/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: EditUserCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.EditUserCtrl'));

    var EditUserCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      EditUserCtrl = $controller('EditUserCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(EditUserCtrl.awesomeThings.length).toBe(3);
    });
  });
});
