function notify(message) {
  window.alert(message);
}

function closeOpenModal() {
  document.querySelectorAll(".modal.show").forEach(function (element) {
    if (window.bootstrap && window.bootstrap.Modal) {
      var instance = window.bootstrap.Modal.getInstance(element);
      if (instance) instance.hide();
    }
  });
}

function submitNewPatient(event) {
  if (event) event.preventDefault();
  var form = event && event.target;
  var name = form && form.elements && form.elements.name ? form.elements.name.value : "New patient";
  window.labDB.patients.push({ name: name });
  notify("Patient saved in demo mode: " + name);
  closeOpenModal();
}

function submitNewTest(event) {
  if (event) event.preventDefault();
  notify("New test queued in demo mode.");
  closeOpenModal();
}

function submitAppointment(event) {
  if (event) event.preventDefault();
  window.labDB.appointments.push({ createdAt: new Date().toISOString() });
  notify("Appointment booked in demo mode.");
  closeOpenModal();
}

function submitPayment() {
  window.labDB.payments.push({ createdAt: new Date().toISOString() });
  notify("Payment processed in demo mode.");
  closeOpenModal();
}

function filterReports() {
  notify("Reports filtered in demo mode.");
}

function exportReports() {
  notify("Report export started in demo mode.");
}

function printCurrentTest() {
  window.print();
}

function batchDeleteSelected() {
  notify("Selected records deleted in demo mode.");
}

function batchExportSelected() {
  notify("Selected records exported in demo mode.");
}

function batchPrintSelected() {
  window.print();
}
