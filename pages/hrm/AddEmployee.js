
  export default class AddEmployee {


     
                constructor(page) {
                    this.page = page;


                    
                    this.employeeFirstName = page.locator('input[placeholder="first name"]');

                     this.employeeMiddleName= page.locator('input[placeholder="middle name"]');


                    this.employeeLastName = page.locator('input[placeholder="last name"]');

                    
                    this.employeeId = page.locator('oxd-grid-2 orangehrm-full-width-grid')
                    .filter({hasText:'Employee Id'}).locator('input[type="text"]');


                }


                 async enterEmployeeFirstName(firstName) {


                    await this.employeeFirstName.fill(firstName);
                 }


                 async enterEmployeeMiddleName(middleName) {

                    await this.employeeMiddleName.fill(middleName);
                 }


                  async enterEmployeeLastName(lastName) {

                    await this.employeeLastName.fill(lastName);
                 }



                 async  enterEmployeeId(id) {

                     const value = await this.employeeId.getAttribute('value');


                       if(!value) {

                        await this.employeeId.fill(id);

                         return id;
                       }

                       return value;

                 }



  }