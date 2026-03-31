public class conditionalsInApex {
    public static void handleCustomerInteractions(string typeOfCustomer, decimal purchaseAmount, Boolean IsNewCustomer, Boolean RefundRequested){
        if(purchaseAmount > 0){
            system.debug('Congratulations, Your Purchase Amount is successful');
        }
        
        if(typeOfCustomer == 'Premium'){
            system.debug('Thank you for purchase, Here\'s your coupon code VENKYCOUPE40 for 40% off');

        }
        
        if(IsNewCustomer == True){
            system.debug('Thank you for Signing up, Here\'s your Welcom Bonus of $199 added to wallet');
        }
        
        if(refundRequested == true){
            system.debug('Your Refund request is Approved, Here\'s your transaction ID');
        }
    }
    
    public static void handleMySchedule(integer timeInHours){
        if(timeInHours == 9){
            system.debug('Break Fast Time');
        }
        else if(timeInHours == 10){
            system.debug('Salesforce Make Sesnse Time');
        }
        else if(timeInHours == 13){
            system.debug('LWC Basics Learning');
        }
        else if(timeInHours == 16){
            system.debug('Dinner Time');
        }
        else{
            system.debug('Enjoy the free time');
        }
    }
    
    public static void handleMyScheduleInSwitchCase(Integer timeInHours){
        Switch on timeInHours{
            when 8{
                system.debug('Breakfast Time');
            }
            when 10{
                system.debug('Office Time');
            }
            when 4,9{
                system.debug('salesforce Makesense Time');
            }
            When else{
                system.debug('Enjoy the free Time');
            }
        }
    }
}