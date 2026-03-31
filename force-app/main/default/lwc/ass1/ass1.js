import { LightningElement } from 'lwc';

export default class Ass1 extends LightningElement {

    password = '';
    passwordType = 'password';
    showMessage = false;

    get eyeIcon() {
        return this.passwordType === 'password'
            ? 'utility:preview'
            : 'utility:hide';
    }

    handleChange(event) {
        this.password = event.target.value;
    }

    togglePassword() {
        this.passwordType =
            this.passwordType === 'password' ? 'text' : 'password';
    }

    copyPassword() {

        navigator.clipboard.writeText(this.password);

        this.showMessage = true;

        setTimeout(() => {
            this.showMessage = false;
        }, 2000);

    }
}