const { pool } = require("./pool");

async function migrate() {
  await pool.query(`
    create table if not exists patients (
      id serial primary key,
      name varchar(150) not null,
      phone varchar(30) not null
    );

    create table if not exists users (
      id serial primary key,
      name varchar(150) not null,
      email varchar(150) unique not null,
      demo_password varchar(80) not null default 'demo123',
      role varchar(20) not null check (role in ('patient', 'staff')),
      patient_id integer references patients(id)
    );

    alter table users add column if not exists demo_password varchar(80) not null default 'demo123';

    create table if not exists specializations (
      id serial primary key,
      name varchar(120) unique not null
    );

    create table if not exists doctors (
      id serial primary key,
      name varchar(150) not null,
      title varchar(150) not null,
      room varchar(50) not null,
      specialization_id integer not null references specializations(id)
    );

    create table if not exists slots (
      id serial primary key,
      doctor_id integer not null references doctors(id),
      date date not null,
      start_time time not null,
      end_time time not null,
      status varchar(20) not null default 'available' check (status in ('available', 'booked'))
    );

    create table if not exists appointments (
      id serial primary key,
      patient_id integer not null references patients(id),
      slot_id integer not null references slots(id),
      status varchar(20) not null default 'booked' check (status in ('booked', 'confirmed', 'cancelled')),
      type varchar(20) not null default 'in_person' check (type in ('in_person', 'online')),
      created_at timestamptz not null default now()
    );

    create unique index if not exists one_active_appointment_per_slot
      on appointments(slot_id)
      where status in ('booked', 'confirmed');

    create table if not exists waitlist_entries (
      id serial primary key,
      patient_id integer not null references patients(id),
      doctor_id integer references doctors(id),
      specialization_id integer references specializations(id),
      priority varchar(20),
      recorded_at timestamptz not null default now(),
      status varchar(20) not null default 'active' check (status in ('active', 'removed')),
      check (
        (doctor_id is not null and specialization_id is null)
        or (doctor_id is null and specialization_id is not null)
      )
    );

    create table if not exists waitlist_offers (
      id serial primary key,
      source_appointment_id integer not null references appointments(id),
      patient_id integer not null references patients(id),
      entry_id integer not null references waitlist_entries(id),
      slot_id integer not null references slots(id),
      doctor_id integer not null references doctors(id),
      specialization_id integer not null references specializations(id),
      date date not null,
      start_time time not null,
      end_time time not null,
      type varchar(20) not null check (type in ('in_person', 'online')),
      expires_at timestamptz not null,
      status varchar(20) not null default 'open' check (status in ('open', 'accepted', 'declined', 'expired', 'closed')),
      closed_reason varchar(20) check (
        (status <> 'closed' and closed_reason is null)
        or (
          status = 'closed'
          and closed_reason is not null
          and closed_reason in (
            'not_valid', 'entry_removed', 'overlap', 'not_on_list', 'slot_not_for_offer', 'already_on_slot'
          )
        )
      )
    );

    create table if not exists waitlist_messages (
      id serial primary key,
      audience varchar(20) not null check (audience in ('patient', 'staff')),
      patient_id integer references patients(id),
      offer_id integer references waitlist_offers(id),
      slot_id integer not null references slots(id),
      source_appointment_id integer not null references appointments(id),
      kind varchar(20) not null check (kind in (
        'invited', 'accepted', 'declined', 'expired', 'no_candidate', 'exhausted',
        'under_30', 'invalid_type', 'invalid_slot', 'invalid_target', 'past_start'
      )),
      status varchar(20) not null default 'recorded' check (status in ('recorded', 'not_delivered')),
      created_at timestamptz not null default now()
    );

    create unique index if not exists one_active_waitlist_entry_per_patient_doctor
      on waitlist_entries(patient_id, doctor_id)
      where status = 'active' and doctor_id is not null;

    create unique index if not exists one_active_waitlist_entry_per_patient_specialization
      on waitlist_entries(patient_id, specialization_id)
      where status = 'active' and specialization_id is not null;

    create unique index if not exists one_open_offer_per_patient
      on waitlist_offers(patient_id)
      where status = 'open';

    create unique index if not exists one_open_offer_per_slot
      on waitlist_offers(slot_id)
      where status = 'open';

  `);
}

if (require.main === module) {
  migrate()
    .then(() => pool.end())
    .catch((error) => {
      console.error(error);
      pool.end().finally(() => process.exit(1));
    });
}

module.exports = { migrate };
