
 export default class EmployeeDetail {

             


                   constructor(page) {

                     this.page= page;

                     this.firstName= page.locator('input[placeholder="First Name"]');

                     this.middleName= page.locator('input[placeholder="Middle Name"]'); 

                     this.lastName= page.locator('input[placeholder="Last Name"]');

                   }



                    
                   async updateEmployeeDetails(firstName,middleName,lastName) {


                       if(firstName) {
                           await this.firstName.fill(firstName);
                       }

                       if(middleName) {
                           await this.middleName.fill(middleName);
                       }

                       if(lastName) {
                           await this.lastName.fill(lastName);
                       }


                      


                   }

                    async clickOnSaveButton() {
                        

const personalDetailsSaveBtn = page
  .locator('.orangehrm-horizontal-padding')
  .filter({ hasText: 'Personal Details' })
  .getByRole('button', { name: 'Save' });                  

       await personalDetailsSaveBtn.click();


                    }   


                     async  verifyToastMessage(){

await expect(page.locator('.oxd-toast').filter({ hasText: 'Successfully Updated' })).toBeVisible();

                     }


}

                    

 