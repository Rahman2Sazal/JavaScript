
const myCheckbox= document.getElementById("myCheckbox");
const visaBtn= document.getElementById("visaBtn");
const masterCardBtn= document.getElementById("masterCardBtn");
const paypalBtn=document.getElementById("paypalBtn");
const mySubmit=document.getElementById("mySubmit");

myCheckbox.checked = false;
visaBtn.checked = false;
masterCardBtn.checked = false;
paypalBtn.checked = false;

const subResult=document.getElementById("subResult");
const paymentMethodResult= document.getElementById("paymentMethodResult");

mySubmit.onclick= function(){
    if(myCheckbox.checked)
    {
        subResult.textContent= `Subscription Status: You are subscribed to a service.`;

         if (visaBtn.checked)
        {
            paymentMethodResult.textContent=`My Payment Method Status: You paid by Visa`;

        }
        else if (masterCardBtn.checked)
        {
            paymentMethodResult.textContent=`My Payment Method Status: You paid by Mastercard`;
            
        }
        else if (paypalBtn.checked)
        {
            paymentMethodResult.textContent=`My Payment Method Status: You paid by Paypal`;
            
        }
        else
        {
            paymentMethodResult.textContent=`My Payment Method Status: Please select your payment method`;
        }

    }
    
    else 
       {
         subResult.textContent = `Subscription Status: You are not subscribed to any services.
         Please subscribe first.`;
         paymentMethodResult.textContent=`My Payment Method Status: Undefined`;
         
       }
    
      
}

