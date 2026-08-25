

 export default class EmployeeList { 



          constructor(page) { 


             this.page= page;


              
             this.EmployeeList= page.getByRole('link',{name:'Employee List'});


             this.employeeId= page.locator('.oxd-input-group.oxd-input-field-bottom-space').locator('input').nth(1);

             this.clickOnSearchButton= page.getByRole('button',{name:' Search '});

             this.resetButton= page.getByRole('button',{name:' Reset '});

               
              this.targetRow=  (id)=>{

              return   page.locator('.oxd-table-card').filter({hasText:id})


              }


               this.editButton = targetRow(id).locator('button[type="button"]').nth(1);

          }


           async   enterEmployeeId(id) {

              await this.employeeId.fill(id);
        }


         async clickOnSearchButton() {

            await this.clickOnSearchButton.click();
        }



          async  verifyEmployeeIdinTable(id) {

                 const row = await this.targetRow(id).isVisible();

                     return row.locator('div').textContent();
          }


           async clickOnEditButton(id) {

            const row = await this.targetRow(id);

                   await  row.locator('.bi-pencil-fill').click();

           }
       

           
    }