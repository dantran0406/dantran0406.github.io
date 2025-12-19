const form = document.getElementById('contactForm');
    const warningNote = document.getElementById('warningNote');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const inputs = form.querySelectorAll('input, textarea');
        let emptyFields = false;

        inputs.forEach(input => {
        if (!input.value.trim()) {
            emptyFields = true;
            }
        });

        if (emptyFields) {
            warningNote.style.display = 'block';
        } else {
                
            warningNote.style.display = 'none';
            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => {
            data[key] = value;
        });
            console.log("Données du formulaire :", data);
            alert('Merci ! Votre message a été soumis avec succès.');
            form.reset();
        }
});