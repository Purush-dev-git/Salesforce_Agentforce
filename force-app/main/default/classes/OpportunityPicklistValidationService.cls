public with sharing class OpportunityPicklistValidationService {

    @AuraEnabled(cacheable=true)
    public static List<Map<String, String>> findInvalidPicklistValues(Id opportunityId) {

        List<Map<String, String>> invalidFields = new List<Map<String, String>>();

        Opportunity opp = [
            SELECT Id FROM Opportunity WHERE Id = :opportunityId LIMIT 1
        ];

        Map<String, Schema.SObjectField> fieldMap =
            Schema.SObjectType.Opportunity.fields.getMap();

        for (String fieldName : fieldMap.keySet()) {

            Schema.DescribeFieldResult dfr =
                fieldMap.get(fieldName).getDescribe();

            if (dfr.getType() != Schema.DisplayType.Picklist
                && dfr.getType() != Schema.DisplayType.MultiPicklist) {
                continue;
            }

            if (!dfr.isRestrictedPicklist()) {
                continue;
            }

            Object fieldValue = opp.get(fieldName);
            if (fieldValue == null) continue;

            Boolean isValid = false;

            for (Schema.PicklistEntry pe : dfr.getPicklistValues()) {
                if (pe.isActive() && pe.getValue() == String.valueOf(fieldValue)) {
                    isValid = true;
                    break;
                }
            }

            if (!isValid) {
                Map<String, String> data = new Map<String, String>();
                data.put('label', dfr.getLabel());
                data.put('apiName', fieldName);
                data.put('value', String.valueOf(fieldValue));
                invalidFields.add(data);
            }
        }

        return invalidFields;
    }
}
