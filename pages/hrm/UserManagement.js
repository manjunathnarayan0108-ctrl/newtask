
 export default class  UserManagement {
     


              constructor( page) {


                this.page = page;

                this.addButton= page.locator('button[type="button"]');

              
                 this.userRole= page.locator('div[class="oxd-select-text oxd-select-text--active"]').first();

                 this.userStatus = page.locator('div[class="oxd-select-text oxd-select-text--active"]').nth(1);


                  this.employeeName = page.locator('input[placeholder="Type for hints..."]');


                  this.username= page.locator('input[placeholder="username"]');


                 this.password=page.locator("input[type='password']").first();


                    this.confirmPassword=page.locator("input[type='password']").nth(1);

                    this.cancelButton= page.getByRole('button',{name:' Cancel '});



                    this.saveButton= page.getByRole('button',{name:' Save '});



              }



               async   selectUserRole(role) {

                 await  this.page.getByRole('option', { name: role }).click();

               }


             async  selectUserStatus(status) {

                     await this.page.getByRole('option', { name: status }).click();
                }




            }

 