/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: CustomReportsCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.CustomReportsCtrl'));

    var CustomReportsCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      CustomReportsCtrl = $controller('CustomReportsCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(CustomReportsCtrl.awesomeThings.length).toBe(3);
    });
  });
});
