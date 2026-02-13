/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: DashboardCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.DashboardCtrl'));

    var DashboardCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      DashboardCtrl = $controller('DashboardCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(DashboardCtrl.awesomeThings.length).toBe(3);
    });
  });
});
