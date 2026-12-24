function button(text, onclick) {
  return ("<button onclick=\"" + onclick + "\">" + text + "</button>");
}

let bruhed = false;

function bruh() {
  var audio = new Audio("../assets/noisybruh.mp3");
  audio.play();

  if (!bruhed) {
    document.body.innerHTML += ("<p>Did you enjoy the House so far ?</p>" +
      button("Yes","enjoy_yes()") +
      button("No", "enjoy_no()"));
    bruhed = true;
  }

}

let enjoyed = false;

function enjoy_yes() {
  var audio = new Audio("../assets/noisybruh.mp3");
  audio.play();

  if (!enjoyed) {
    document.body.innerHTML += "<p>Good to hear! And maybe you'll be interested by s'more content?</p>";
    document.body.innerHTML += button("Yes","interested()");
    document.body.innerHTML += button("No", "uninterested()");
    enjoyed = true;
  }
}

function enjoy_no() {
  var audio = new Audio("../assets/noisybruh.mp3");
  audio.play();

  if (!enjoyed) {
    document.body.innerHTML += "<p>That is very unfortunate. However...</p>"
    document.body.innerHTML += button("Try to look interested","interested_notliked()");
    document.body.innerHTML += button("Do not try to look interested", "uninterested_notliked()");
    enjoyed = true;
  }
}

function uninterested_notliked() {
  var audio = new Audio("../assets/noisybruh.mp3");
  audio.play();
}

function interested_notliked() {
  var audio = new Audio("../assets/Rick Astley - Gonna Give You Up.mp3");
  audio.play();
}

function uninterested() {
  var audio = new Audio("../assets/ok_3.mp3");
  audio.play();
}

let interesteded = false;
function interested() {
  var audio = new Audio("../assets/door_creak.mp3");
  audio.play();

  if (!interesteded) {
    document.body.innerHTML += "<p>In this case, come and visit the basement! I'm staying here. It was nice talking with you.</p>"
    document.body.innerHTML += "<a class='fadein' href='./basement.html'>The Basement</a>"
    interesteded = true;
  }
}
