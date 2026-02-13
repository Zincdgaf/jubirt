function unlock() {
  const pass = document.getElementById("passcode").value;
  const error = document.getElementById("error");
  const correctPass = "12062025"; 

  if (pass === correctPass) {
    window.location.href = "video.html";
  } else {
    error.textContent = "Wrong passcode 💔 Try again!";
  }
}
