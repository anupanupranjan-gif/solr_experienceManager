/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: CreateWidgetCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.CreateWidgetCtrl'));

    var CreateWidgetCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      CreateWidgetCtrl = $controller('CreateWidgetCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(CreateWidgetCtrl.awesomeThings.length).toBe(3);
    });
  });
});
