public with sharing class AccountTableController {

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts(Integer pageSize, Integer offset) {

        if (!Schema.sObjectType.Account.isAccessible()) {
            return new List<Account>();
        }

        return [
            SELECT
                Id,
                Name,
                Phone,
                Fax,
                AccountNumber,
                Website,
                TickerSymbol,
                Type,
                Ownership
            FROM Account
            ORDER BY CreatedDate DESC
            LIMIT :pageSize
            OFFSET :offset
        ];
    }

    @AuraEnabled(cacheable=true)
    public static Integer getTotalAccountCount() {
        return [SELECT COUNT() FROM Account];
    }
}
