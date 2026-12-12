
import {Page , Locator} from '@playwright/test';
export class cartlatestB {
    x=121;
    username="akshay059";

    //locators
    private readonly logoutLink: Locator;

    //actions
    
     async getHomePageTitle(): Promise<string> {
        return await this.page.title();
    }
}

