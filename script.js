function calc() {
  let principle = Number(document.getElementById("Principle").value);
  let time = Number(document.getElementById("Time").value);
  let ROI = Number(document.getElementById("Interest").value);
  result.innerHTML = "";

  if (
    !Number.isFinite(principle) ||
    !Number.isFinite(time) ||
    !Number.isFinite(ROI)
  ) {
    document.getElementById("result").innerHTML = "";
    let error_msg = document.createElement("h2");
    error_msg.innerText = "Invalid input";
    error_msg.classList.add("error-message");
    document.getElementById("result").append(error_msg);
  } else {
    let si = (principle * time * ROI) / 100;

    document.getElementById("show_int").innerText = `interest: ${si}`;

    let total = principle + si;
    document.getElementById("show_total").innerText = `total: ${total}`;
  }
}
