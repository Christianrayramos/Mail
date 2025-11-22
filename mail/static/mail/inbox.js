document.addEventListener('DOMContentLoaded', function() {

  // Use buttons to toggle between views
  document.querySelector('#inbox').addEventListener('click', () => load_mailbox('inbox'));
  document.querySelector('#sent').addEventListener('click', () => load_mailbox('sent'));
  document.querySelector('#archived').addEventListener('click', () => load_mailbox('archive'));
  document.querySelector('#compose').addEventListener('click', compose_email);

  // By default, load the inbox
  load_mailbox('inbox');
});

function compose_email() {

  // Show compose view and hide other views
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'block';
  document.querySelector('#view-email').style.display = 'none';

  // Clear out composition fields
  document.querySelector('#compose-recipients').value = '';
  document.querySelector('#compose-subject').value = '';
  document.querySelector('#compose-body').value = '';

  document.querySelector('#compose-form').onsubmit = () => {
    fetch('/emails',{
      method: 'POST',
      body: JSON.stringify({
          recipients: document.querySelector('#compose-recipients').value,
          subject: document.querySelector('#compose-subject').value,
          body: document.querySelector('#compose-body').value
      }),
      headers: {
        'Content-Type': 'application/json'
      }
  })
  .then(response => response.json())
  .then(result => {
      console.log(result);
      if (result.error) {
        alert(`Error: ${result.error}`);
      } else {
        alert('Email sent successfully!');
        load_mailbox('sent');
      }
  })
  .catch(error => {
    console.error('Error:', error);
    alert('something went wrong');
  });
  return false;
  }; 

}

function load_mailbox(mailbox) {
  
  // Show the mailbox and hide other views
  document.querySelector('#emails-view').style.display = 'block';
  document.querySelector('#compose-view').style.display = 'none';
  document.querySelector('#view-email').style.display = 'none';

  // Show the mailbox name
  document.querySelector('#emails-view').innerHTML = `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;

  fetch(`/emails/${mailbox}`)
  .then (response => response.json())
  .then (emails => {
      emails.forEach((email) => {
          const element = document.createElement('div');
          element.className = 'emailbox'
          const leftDiv = document.createElement('div');
          leftDiv.style.flex = '1';
          leftDiv.style.marginRight = '20px';
          leftDiv.innerHTML = `<span id="sender-text">${email.sender}</span> ${email.subject}` 
          const rightDiv = document.createElement('div');
          rightDiv.className = 'rightDiv'
          const time = document.createElement('span');
          time.textContent = email.timestamp;
          time.style.color = 'gray';
          time.style.fontSize = '0.9em'
          element.style.backgroundColor = email.read? '#f0f0f0' : '#ffffff';
          const senderText = leftDiv.querySelector('#sender-text');
          senderText.style.fontWeight = email.read? 'normal':'bold';
          
          if (mailbox !== 'sent'){
            const archiveButton = document.createElement('button');
            archiveButton.className = 'btn btn-sm btn-primary';
            archiveButton.textContent = !email.archived ? 'Archive':'Unarchive';
            archiveButton.addEventListener('click', () => {
              const archi = !email.archived ? true : false;
              fetch(`emails/${email.id}`,{
                method: 'PUT',
                body: JSON.stringify({
                  archived: archi
                })
              })
              .then(() => load_mailbox('inbox'));
              console.log('archive button has been clicked');
            });
            rightDiv.append(time);
            rightDiv.append(archiveButton);
          } else{
            rightDiv.append(time);
          }
          element.append(leftDiv);
          element.append(rightDiv);
          document.querySelector('#emails-view').append(element);

          element.addEventListener('click', () => {
            fetch(`emails/${email.id}`,{
              method: 'PUT',
              body: JSON.stringify({
                read: true
              })
            })
            loadEmail(email.id)
          });
          document.querySelector('#emails-view').append(element)
      })
      console.log(emails);
  });
  return false;
}

function loadEmail(email_id){
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'none';
  document.querySelector('#view-email').style.display = 'block';
  
  fetch(`/emails/${email_id}`)
  .then (response => response.json())
  .then(email => {
    document.querySelector('#view-email').innerHTML = `<strong>From:</strong> ${email.sender}<br>
    <strong>To:</strong> ${email.recipients}<br> 
    <strong>Subject:</strong> ${email.subject}<br> 
    <strong>Timestamp:</strong> ${email.timestamp}<br>
    <button class="btn btn-sm btn-outline-primary" id='reply'> Reply </button> 
    <hr>
    ${email.body}`
    console.log('this element has been clicked');
    document.querySelector('#reply').addEventListener('click', () => {
      compose_email();
      document.querySelector('#compose-recipients').value = `${email.sender}`
      const subject = email.subject.startsWith('Re:') ? email.subject : `Re: ${email.subject}`;
      document.querySelector('#compose-subject').value = subject;
      document.querySelector('#compose-body').value = ` "On ${email.timestamp} ${email.sender} wrote: ${email.body}"  `
      console.log('reply button has been clicked');
    });
  });
}




