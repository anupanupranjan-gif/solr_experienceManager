/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: UserSessionCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.UserSessionCtrl'));

    var UserSessionCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      UserSessionCtrl = $controller('UserSessionCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(UserSessionCtrl.awesomeThings.length).toBe(3);
    });
  });
});
