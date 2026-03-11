import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountTableController.getAccounts';
import getTotalAccountCount from '@salesforce/apex/AccountTableController.getTotalAccountCount';

const COLUMNS = [
    { label: 'Account Name', fieldName: 'Name' },
    { label: 'Phone', fieldName: 'Phone', type: 'phone' },
    { label: 'Fax', fieldName: 'Fax', type: 'phone' },
    { label: 'Account Number', fieldName: 'AccountNumber' },
    { label: 'Website', fieldName: 'Website', type: 'url' },
    { label: 'Ticker Symbol', fieldName: 'TickerSymbol' },
    { label: 'Type', fieldName: 'Type' },
    { label: 'Ownership', fieldName: 'Ownership' }
];

export default class AccountTable extends LightningElement {

    columns = COLUMNS;
    accounts;
    error;

    pageSize = 5;
    pageNumber = 1;
    totalRecords = 0;

    get offset() {
        return (this.pageNumber - 1) * this.pageSize;
    }

    get disablePrevious() {
        return this.pageNumber === 1;
    }

    get disableNext() {
        return this.pageNumber * this.pageSize >= this.totalRecords;
    }

    @wire(getAccounts, {
        pageSize: '$pageSize',
        offset: '$offset'
    })
    wiredAccounts({ data, error }) {
        if (data) {
            this.accounts = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.accounts = undefined;
        }
    }

    @wire(getTotalAccountCount)
    wiredTotal({ data }) {
        if (data !== undefined) {
            this.totalRecords = data;
        }
    }

    handleNext() {
        if (!this.disableNext) {
            this.pageNumber++;
        }
    }

    handlePrevious() {
        if (!this.disablePrevious) {
            this.pageNumber--;
        }
    }
}
