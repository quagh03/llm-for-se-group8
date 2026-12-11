const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { app, migrateAndSeed, pool } = require("../server");

function headers(userId) {
  return {
    "Content-Type": "application/json",
    "X-Demo-User-Id": String(userId),
  };
}

function createSession() {
  let server;
  let baseUrl;

  async function request(urlPath, options = {}) {
    const response = await fetch(`${baseUrl}${urlPath}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
    const body = await response.json();
    return { response, body };
  }

  async function query(sql, params = []) {
    const result = await pool.query(sql, params);
    return result.rows;
  }

  test.before(async () => {
    await migrateAndSeed({ reset: true });
    server = app.listen(0);
    await new Promise((resolve) => server.once("listening", resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  test.beforeEach(async () => {
    await migrateAndSeed({ reset: true });
  });

  test.after(async () => {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
    }
    await pool.end();
  });

  async function createSlot({
    doctorId = 1,
    date = "2099-06-01",
    startTime = "09:00",
    endTime = "09:30",
  } = {}) {
    const created = await request("/api/slots", {
      method: "POST",
      headers: headers(2),
      body: JSON.stringify({ doctorId, date, startTime, endTime }),
    });
    assert.equal(created.response.status, 201);
    return created.body.data;
  }

  async function joinWaitlist(userId, body) {
    return request("/api/waitlist-entries", {
      method: "POST",
      headers: headers(userId),
      body: JSON.stringify(body),
    });
  }

  async function bookAndCancel(slotId, userId = 1, type = "in_person") {
    const booked = await request("/api/appointments", {
      method: "POST",
      headers: headers(userId),
      body: JSON.stringify({ slotId, type }),
    });
    assert.equal(booked.response.status, 201);
    const cancelled = await request(`/api/appointments/${booked.body.data.id}/cancel`, {
      method: "POST",
      headers: headers(userId),
      body: "{}",
    });
    assert.equal(cancelled.response.status, 200);
    return booked.body.data.id;
  }

  async function activate(appointmentId, userId = 1) {
    return request("/api/waitlist/activations", {
      method: "POST",
      headers: headers(userId),
      body: JSON.stringify({ appointmentId }),
    });
  }

  function readSource(...parts) {
    return fs.readFileSync(path.join(__dirname, "..", ...parts), "utf8");
  }

  return {
    test,
    assert,
    headers,
    request,
    query,
    createSlot,
    joinWaitlist,
    bookAndCancel,
    activate,
    readSource,
    pool,
  };
}

module.exports = { createSession, headers };
