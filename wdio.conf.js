exports.config = {
  runner: 'local',
  port: 4723,

  specs: ['./test/specs/**/*.js'],
  exclude: [],

  maxInstances: 1,

  capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'emulator-5554', // або своє ім’я емулятора з adb devices
    'appium:platformVersion': '11.0',     // версію емулятора, якщо інша — заміни
    'appium:automationName': 'UiAutomator2',
    'appium:app': 'C:\\Users\\User\\Downloads\\ApiDemos-debug.apk',
    'appium:autoGrantPermissions': true
  }],

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  services: ['appium'],

  framework: 'mocha',
  reporters: ['spec'],

  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  }
}
