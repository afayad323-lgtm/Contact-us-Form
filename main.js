//selectors
let firstNameInput = document.getElementById('first-name');
let secondNameInput = document.getElementById('Second-name');
let emailInput = document.getElementById('email');
let generalQueryRadio = document.getElementById('query1');
let supportQueryRadio = document.getElementById('query2');
let messageInput = document.getElementById('message');
let submitButton = document.getElementById('submit-btn');
let span1 = document.getElementById('span1');
let span2 = document.getElementById('span2');
let span3 = document.getElementById('span3');
let span4 = document.getElementById('span4');
//event listener
submitButton.addEventListener('click', function(event) {
    event.preventDefault();
    //collecting form data
    let formData = {
        firstName: firstNameInput.value,
        secondName: secondNameInput.value,
        email: emailInput.value,
        queryType: generalQueryRadio.checked ? 'General Query' : supportQueryRadio.checked ? 'Support' : '',
        message: messageInput.value
    };

    //logging form data to console
   
     let emailValidation = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/ig;
    if (!formData.email.match(emailValidation)) {
        span3.textContent = '*Please enter a valid email address';
         return;
    };

   

   

    //validation and feedback can be added here
    if (formData.firstName === '') {
        span1.textContent = '*First name is required';
        return;
    } else {
        span1.textContent = '';
    };
    if (formData.secondName === '') {
        span2.textContent = '*Second name is required';
         return;
    } else {
        span2.textContent = '';
    }
    if (formData.email === '') {
        span3.textContent = '*Email is required';
         return;
    } else {
        span3.textContent = '';
    }
    if (formData.queryType === '') {
        span4.textContent = '*Please select a query type';
            return; 
    } else { 
        span4.textContent = '';
    };

    //resetting the form
    firstNameInput.value = '';
    secondNameInput.value = '';
    emailInput.value = '';
    generalQueryRadio.checked = false;
    supportQueryRadio.checked = false;
    messageInput.value = ''; 
    
     console.log('Form Data Submitted:', formData);
    

    

});



