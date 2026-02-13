/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: UsersCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.UsersCtrl'));

    var UsersCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      UsersCtrl = $controller('UsersCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(UsersCtrl.awesomeThings.length).toBe(3);
    });
  });
});
