
 export default  class SideMenu {


              

                 constructor (page) {


                     this.page =page;

                      this.adminMenu = page.locator('a[href="/web/index.php/admin/viewAdminModule"]');
                  
                      this.pimMenu = page.locator('a[href="/web/index.php/pim/viewPimModule"]');
                      this.leaveMenu = page.locator('a[href="/web/index.php/leave/viewLeaveModule"]');   
                 }


                   async clickOnAdminMenu() {
                     await this.adminMenu.click({timeout: 5000});
                   }

                   async clickOnPimMenu() {
                     await this.pimMenu.click({timeout: 5000});
                   }

                   async clickOnLeaveMenu() {
                     await this.leaveMenu.click({timeout: 5000});
                   }

 }

