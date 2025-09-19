import Schedule from '../models/schedule.js';

//patient
export const bookAppointment = async (req, res) => {
  try {
    const { scheduleId } = req.body;
    const patientId = req.user.id;

    const schedule = await Schedule.findByPk(scheduleId);
    if (!schedule || schedule.status !== "available") {
      return res.status(400).json({ message: "Slot not available" });
    }

    schedule.patientId = patientId;
    schedule.status = "booked";
    await schedule.save();

    res.json({ message: "Appointment booked successfully", schedule });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error booking appointment" });
  }
};

export const requestReschedule = async (req, res) => {
  try {
    const { scheduleId, newDate } = req.body;
    const patientId = req.user.id;

    const schedule = await Schedule.findByPk(scheduleId);
    if (!schedule || schedule.patientId !== patientId) {
      return res.status(403).json({ message: "Unauthorized request" });
    }

    schedule.status = "reschedule_requested";
    schedule.notes = `Patient requested new date: ${newDate}`;
    await schedule.save();

    res.json({ message: "Reschedule request sent", schedule });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error requesting reschedule" });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const { scheduleId } = req.body;
    const patientId = req.user.id;

    const schedule = await Schedule.findByPk(scheduleId);
    if (!schedule || schedule.patientId !== patientId) {
      return res.status(403).json({ message: "Unauthorized request" });
    }

    schedule.patientId = null;
    schedule.status = "available";
    schedule.notes = "Appointment cancelled by patient";
    await schedule.save();

    res.json({ message: "Appointment cancelled", schedule });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error cancelling appointment" });
  }
};

//practitioner
export const createSlot = async (req, res) => {
  try {
    const { date } = req.body;
    const practitionerId = req.user.id;

    const newSlot = await Schedule.create({
      practitionerId,
      date,
      status: "available",
    });

    res.json({ message: "Slot created", newSlot });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating slot" });
  }
};

export const approveReschedule = async (req, res) => {
  try {
    const { scheduleId, approvedDate } = req.body;

    const schedule = await Schedule.findByPk(scheduleId);
    if (!schedule || schedule.status !== "reschedule_requested") {
      return res.status(400).json({ message: "No reschedule request found" });
    }

    schedule.date = approvedDate;
    schedule.status = "booked";
    schedule.notes = "Reschedule approved";
    await schedule.save();

    res.json({ message: "Reschedule approved", schedule });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error approving reschedule" });
  }
};

export const rejectReschedule = async (req, res) => {
  try {
    const { scheduleId } = req.body;

    const schedule = await Schedule.findByPk(scheduleId);
    if (!schedule || schedule.status !== "reschedule_requested") {
      return res.status(400).json({ message: "No reschedule request found" });
    }

    schedule.status = "booked";
    schedule.notes = "Reschedule rejected by practitioner";
    await schedule.save();

    res.json({ message: "Reschedule rejected", schedule });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error rejecting reschedule" });
  }
};

export const markCompleted = async (req, res) => {
  try {
    const { scheduleId } = req.body;

    const schedule = await Schedule.findByPk(scheduleId);
    if (!schedule || schedule.status !== "booked") {
      return res.status(400).json({ message: "Appointment not in progress" });
    }

    schedule.status = "completed";
    await schedule.save();

    res.json({ message: "Appointment marked as completed", schedule });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error marking appointment completed" });
  }
};

//admin
export const getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.findAll();
    res.json(schedules);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching schedules" });
  }
};

export const deleteSchedule = async (req, res) => {
  try {
    const { scheduleId } = req.params;
    await Schedule.destroy({ where: { id: scheduleId } });

    res.json({ message: "Schedule deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting schedule" });
  }
};
