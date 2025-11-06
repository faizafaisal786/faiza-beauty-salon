// This file will contain functions related to appointment management.
// For example: createAppointment, getAppointments, updateAppointment, deleteAppointment

class AppointmentManager {
  constructor() {
    this.appointments = [];
  }

  createAppointment(appointment) {
    this.appointments.push(appointment);
    return appointment;
  }

  getAppointments() {
    return this.appointments;
  }

  updateAppointment(id, updatedAppointment) {
    const index = this.appointments.findIndex(app => app.id === id);
    if (index !== -1) {
      this.appointments[index] = { ...this.appointments[index], ...updatedAppointment };
      return this.appointments[index];
    }
    return null;
  }

  deleteAppointment(id) {
    const initialLength = this.appointments.length;
    this.appointments = this.appointments.filter(app => app.id !== id);
    return this.appointments.length < initialLength;
  }
}

module.exports = AppointmentManager;