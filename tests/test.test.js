
 import {test,expect} from '@playwright/test';

  import SideMenu from '../pages/hrm/Sidemenu';

  import LoginPage from '../pages/hrm/LoginPage';


  import AddEmployee from '../pages/hrm/AddEmployee';



        test('test' , async ({page})=>{


             await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee')

              
             let   loginpage = new LoginPage(page);

               await loginpage.loginToApp('Admin','admin123');

               await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee');



             let   sidemenu = new SideMenu(page);

                await sidemenu.clickOnAdminMenu();

                await sidemenu.clickOnPimMenu();

                let AddEmployeePage = new AddEmployee(page);

               await page.getByRole('link',{name:"Add Employee"}).click();


                         
            //    await AddEmployeePage.enterEmployeeId('12345');

                // Works 100% reliably


       const employeeIdInput = page
  .locator('.oxd-grid-2.orangehrm-full-width-grid')


//   .filter({ hasText: 'Employee Id' })
  .locator('input');


            await employeeIdInput.fill('12345');


            await page.waitForTimeout(5000);

        })