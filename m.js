function check() {
  let msg = document.getElementById("msg"); 
let pass = "11111";
  let v = document.getElementById("pass").value;

  if (v.length < 5) {
    msg.innerText = "минимум 5 символов";
  } else if (v == "11111") {
    msg.innerText = "вы вошли в систему";
  } else {
    msg.innerText = "введите пароль еще раз";
  }
}

