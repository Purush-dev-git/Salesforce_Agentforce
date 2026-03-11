import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountFetching.getAccounts';

export default class ParentComponent extends LightningElement {

    accounts;
    error;
    isLoading = true;

    @wire(getAccounts)
    wiredAccounts({ data, error }) {
        this.isLoading = false;

        if (data) {
            this.accounts = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.accounts = undefined;
        }
    }
}