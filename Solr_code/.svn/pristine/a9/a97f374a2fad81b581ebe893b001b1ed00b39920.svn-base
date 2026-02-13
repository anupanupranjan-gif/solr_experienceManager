/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: WidgetsCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.WidgetsCtrl'));

    var WidgetsCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      WidgetsCtrl = $controller('WidgetsCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(WidgetsCtrl.awesomeThings.length).toBe(3);
    });
  });
});
