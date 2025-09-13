console.log("Page script loaded.");

            const form = document.getElementById('consultation-form');
            form.addEventListener('submit', function(event) {
                event.preventDefault(); // Prevent the form from actually submitting
                
                const name = document.getElementById('name').value;
                const mobile = document.getElementById('mobile').value;
                
                console.log('Form Submitted!');
                console.log('Name:', name);
                console.log('Mobile:', mobile);

                // Here you would typically send the data to a server
                alert('Thank you for your submission! We will contact you shortly.');
                form.reset();
            });
            
            const finalForm = document.getElementById('final-consultation-form');
            finalForm.addEventListener('submit', function(event) {
                event.preventDefault(); 
                
                const name = document.getElementById('final-name').value;
                const mobile = document.getElementById('final-mobile').value;
                
                console.log('Final Form Submitted!');
                console.log('Name:', name);
                console.log('Mobile:', mobile);

                alert('Thank you! Your appointment request has been sent.');
                finalForm.reset();
            });