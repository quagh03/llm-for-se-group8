const express = require("express");
const waitlistService = require("../services/waitlistService");
const { demoAuth } = require("../middleware/demoAuth");

const router = express.Router();

router.post("/waitlist-entries", demoAuth, async (req, res, next) => {
  try {
    const body = req.body || {};
    const patientId =
      req.user.role === "patient"
        ? body.patientId !== undefined && body.patientId !== null && body.patientId !== ""
          ? body.patientId
          : req.user.patientId
        : body.patientId;
    const entry = await waitlistService.createEntry({
      user: req.user,
      patientId,
      doctorId: body.doctorId,
      specializationId: body.specializationId,
    });
    res.status(201).json({ data: entry });
  } catch (error) {
    next(error);
  }
});

router.post("/waitlist-entries/:id/priority", demoAuth, async (req, res, next) => {
  try {
    const entry = await waitlistService.setPriority({
      user: req.user,
      entryId: req.params.id,
      priority: req.body ? req.body.priority : undefined,
    });
    res.json({ data: entry });
  } catch (error) {
    next(error);
  }
});

router.post("/waitlist-entries/:id/remove", demoAuth, async (req, res, next) => {
  try {
    const entry = await waitlistService.removeEntry({
      user: req.user,
      entryId: req.params.id,
    });
    res.json({ data: entry });
  } catch (error) {
    next(error);
  }
});

router.get("/my-waitlist", demoAuth, async (req, res, next) => {
  try {
    res.json({ data: await waitlistService.listMine(req.user) });
  } catch (error) {
    next(error);
  }
});

router.get("/waitlist", demoAuth, async (req, res, next) => {
  try {
    res.json({ data: await waitlistService.listForStaff(req.user) });
  } catch (error) {
    next(error);
  }
});

router.post("/waitlist/activations", demoAuth, async (req, res, next) => {
  try {
    const result = await waitlistService.activate({
      user: req.user,
      appointmentId: req.body ? req.body.appointmentId : undefined,
    });
    res.status(result.status).json({ data: result.data });
  } catch (error) {
    next(error);
  }
});

router.post("/waitlist-offers/:id/respond", demoAuth, async (req, res, next) => {
  try {
    const result = await waitlistService.respond({
      user: req.user,
      offerId: req.params.id,
      choice: req.body ? req.body.choice : undefined,
    });
    res.status(result.status).json({ data: result.data });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
