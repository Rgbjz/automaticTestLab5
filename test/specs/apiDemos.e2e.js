describe('API Demos App', () => {    
    async function goToHomeScreen() {        
        for (let i = 0; i < 5; i++) {
            try {
                const mainMenu = await $('~Accessibility');
                if (await mainMenu.isDisplayed()) {                    
                    return;
                }
            } catch (e) {
                
            }
            await driver.back();
            await driver.pause(500);
        }        
        await driver.startActivity('io.appium.android.apis', '.ApiDemos');        
    }
    
    beforeEach(async () => {
        await goToHomeScreen();
    });

    it('Ввести назву країни у Screen Top (Views → Auto Complete → 1. Screen Top)', async () => {
    await $('~Views').click();
    await driver.pause(1000);

    await $('~Auto Complete').click();
    await driver.pause(1000);
    
    const screenTop = await $(`android=new UiSelector().text("1. Screen Top")`);
    await screenTop.click();
    await driver.pause(1000);

    const textField = await $('id=io.appium.android.apis:id/edit');
    await textField.setValue('Ukraine');
    await driver.pause(500);

    const value = await textField.getText();
    expect(value).toBe('Ukraine');    
    });



    it('Media → MediaPlayer → Play Audio from Resources (музыка играет)', async () => {
    await $('~Media').click();
    await driver.pause(1000);

    await $('~MediaPlayer').click();
    await driver.pause(1000);

    await $('~Play Audio from Resources').click();
    await driver.pause(2000);

    const playingLabel = await $(`android=new UiSelector().textContains("Playing audio")`);
    expect(await playingLabel.isDisplayed()).toBe(true);

    const activity = await driver.getCurrentActivity();
    expect(activity).toContain('MediaPlayerDemo_Audio');     
});


    it('Animation → Cloning (Run animation with bouncing balls)', async () => {        
    await $('~Animation').click();
    await driver.pause(1000);

    await $('~Cloning').click();
    await driver.pause(1000);
    
    const runBtn = await $('id=io.appium.android.apis:id/startButton');
    expect(await runBtn.isDisplayed()).toBe(true);
    
    await runBtn.click();
    
    await driver.pause(4000);
    
    const stillVisible = await runBtn.isDisplayed();
    expect(stillVisible).toBe(true);    
    });

})
