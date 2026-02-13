/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: SettingsCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.SettingsCtrl'));

    var SettingsCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      SettingsCtrl = $controller('SettingsCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(SettingsCtrl.awesomeThings.length).toBe(3);
    });
  });
});
