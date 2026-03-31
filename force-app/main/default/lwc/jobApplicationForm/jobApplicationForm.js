import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
export default class JobApplicationForm extends LightningElement {
    
    handleSubmit(event) {
        const phoneInput = this.template.querySelector('[data-id="phone"]');
        if (phoneInput.value.startsWith('0')) {
            phoneInput.setCustomValidity('Phone number cannot start with 0');
        } else {
            phoneInput.setCustomValidity('');
        }
        phoneInput.reportValidity();

        // Check the validity of all inputs in the form
        let isValid = true;
        const inputs = this.template.querySelectorAll(
            'lightning-input, lightning-textarea'
            );

        
        inputs.forEach(input => {
        input.reportValidity();

        if (!input.checkValidity()) {
            isValid = false;
           }

        });
        if (isValid) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Your application has been submitted successfully!',
                    variant: 'success',
                })
            );
            this.clearForm();
        }
    }

    clearForm() {
        const inputs = this.template.querySelectorAll(
            'lightning-input, lightning-textarea'
        );
        inputs.forEach(input => {
            input.value = '';
        });
    }

    
}