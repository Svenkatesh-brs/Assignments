import { LightningElement } from 'lwc';

export default class FaqAccordion2 extends LightningElement {

    allowMultiple = false;

    faqs = [
        {
            id: 1,
            question: 'What is Salesforce?',
            answer: 'Salesforce is a cloud-based CRM platform that helps businesses manage operations effectively.',
            isOpen: false
        },
        {
            id: 2,
            question: 'What is LWC?',
            answer: 'Lightning Web Components is a modern framework for building fast UI on Salesforce.',
            isOpen: false
        },
        {
            id: 3,
            question: 'What is Apex?',
            answer: 'Apex is a backend programming language used in Salesforce similar to Java.',
            isOpen: false
        }
    ];

    // Toggle mode (single / multiple)
    handleModeChange(event) {
        this.allowMultiple = event.target.checked;
    }

    // Toggle FAQ open/close
    handleToggle(event) {
        const id = parseInt(event.currentTarget.dataset.id);

        this.faqs = this.faqs.map(faq => {

            if (this.allowMultiple) {
                // Multiple open allowed
                if (faq.id === id) {
                    faq.isOpen = !faq.isOpen;
                }
            } else {
                // Only one open at a time
                faq.isOpen = (faq.id === id) ? !faq.isOpen : false;
            }

            return faq;
        });
    }
}