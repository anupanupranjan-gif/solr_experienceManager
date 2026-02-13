/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: UserReportCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.UserReportCtrl'));

    var UserReportCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      UserReportCtrl = $controller('UserReportCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(UserReportCtrl.awesomeThings.length).toBe(3);
    });
  });
});
