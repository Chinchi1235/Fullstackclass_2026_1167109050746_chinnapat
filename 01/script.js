
document.getElementById("myForm").onsubmit = function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        alert("กรุณากรอกข้อมูลให้ครบ");
    } else {
        alert("ส่งข้อความเสร็จสิ้น");
    }

};
