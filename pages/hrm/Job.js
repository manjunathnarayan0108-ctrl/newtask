

  

   export default class  Job {


                 
                     constructor(page) {


                        this.page= page;

                         this.joninedDate = page.getByPlaceholder('yyyy-dd-mm');


                          
                        
                     }


                      async selectDropdown(name,value) {

                         const jobTitleDropdown = this.page.locator('.oxd-input-group')
                         .filter({hasText:name}).locator('.oxd-select-text-input')


                          // click on the dropdown 

                           await jobTitleDropdown.click();
                            await this.page.locator('.oxd-select-text-input').filter({hasText:value}).click();


                      }



                       async  saveButton(){

                        await this.page.getByRole('button',{name:" Save "});
                       }


                       
   }