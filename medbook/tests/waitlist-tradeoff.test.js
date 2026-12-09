const { createSession } = require("./waitlist-http");

const { test, assert, headers, request, query, createSlot, joinWaitlist, bookAndCancel, activate } =
  createSession();

test("AC-10.17 and the accepted tradeoff leave the offered slot bookable", async () => {
  await joinWaitlist(3, { doctorId: 1 });
  const slot = await createSlot({ doctorId: 1, date: "2099-03-01", startTime: "09:00", endTime: "09:30" });
  const appointmentId = await bookAndCancel(slot.id);
  await activate(appointmentId, 2);
  const openBefore = await query("select id, status from waitlist_offers where slot_id = $1", [slot.id]);
  assert.equal(openBefore[0].status, "open");

  const available = await request("/api/slots/available", { headers: headers(4) });
  assert.equal(available.body.data.some((item) => item.id === slot.id && item.status === "available"), true);
  const byDoctor = await request(`/api/doctors/1/slots?date=${slot.date}`, { headers: headers(4) });
  assert.equal(byDoctor.body.data.some((item) => item.id === slot.id), true);

  const booked = await request("/api/appointments", {
    method: "POST",
    headers: headers(4),
    body: JSON.stringify({ slotId: slot.id, type: "in_person" }),
  });
  assert.equal(booked.response.status, 201);
  const offer = await query("select status from waitlist_offers where id = $1", [openBefore[0].id]);
  assert.equal(offer[0].status, "open");
});
