const contactForm =
document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
    document.getElementById("name").value;

    const email =
    document.getElementById("email").value;

    const message =
    document.getElementById("message").value;

    alert(
`Name: ${name}
Email: ${email}
Message: ${message}`
    );

});
}

const waitlistForm =
document.getElementById("waitlistForm");

if(waitlistForm){

waitlistForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const email =
    document.getElementById(
        "waitlistEmail"
    ).value;

    const updates =
    document.querySelector(
        'input[name="updates"]:checked'
    ).value;

    alert(
`Email: ${email}
Receive Updates: ${updates}`
    );

});
}