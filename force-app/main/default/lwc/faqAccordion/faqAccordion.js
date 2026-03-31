import { LightningElement } from 'lwc';

export default class FaqAccordion extends LightningElement {

    allowMultiple = false;

    // FAQ data with ID added
    questions = [
        {
            id: '1',
            question: 'What is Salesforce?',
            answer: 'Salesforce is a cloud-based CRM platform that helps businesses manage their sales, marketing, and customer service operations.'
        },
        {
            id: '2',
            question: 'What is Lightning Web Components?',
            answer: 'Lightning Web Components (LWC) is a modern JavaScript framework for building web components on the Salesforce platform.'
        },
        {
            id: '3',
            question: 'How do I create a Lightning Web Component?',
            answer: 'To create a Lightning Web Component, you can use the Salesforce CLI and build reusable UI components.'
        }
    ];

    handleToggle(event) {
        this.allowMultiple = event.target.checked;
    }
}