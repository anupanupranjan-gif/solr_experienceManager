/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: ChangepasswordCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.ChangepasswordCtrl'));

    var ChangepasswordCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      ChangepasswordCtrl = $controller('ChangepasswordCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(ChangepasswordCtrl.awesomeThings.length).toBe(3);
    });
  });
});
