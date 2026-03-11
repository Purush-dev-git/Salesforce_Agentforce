import { LightningElement, api, wire } from 'lwc';
import findInvalidPicklistValues
    from '@salesforce/apex/OpportunityPicklistValidationService.findInvalidPicklistValues';

export default class OpportunityPicklistValidation extends LightningElement {

    @api recordId;
    invalidFields = [];

    columns = [
        { label: 'Field Label', fieldName: 'label' },
        { label: 'API Name', fieldName: 'apiName' },
        { label: 'Invalid Value', fieldName: 'value' }
    ];

    @wire(findInvalidPicklistValues, { opportunityId: '$recordId' })
    wiredResult({ data, error }) {
        if (data) {
            this.invalidFields = data;
        }
        if (error) {
            console.error(error);
        }
    }

    get hasInvalidValues() {
        return this.invalidFields.length > 0;
    }
}
