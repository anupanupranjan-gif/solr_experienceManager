/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: UpdateWidgetCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.UpdateWidgetCtrl'));

    var UpdateWidgetCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      UpdateWidgetCtrl = $controller('UpdateWidgetCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(UpdateWidgetCtrl.awesomeThings.length).toBe(3);
    });
  });
});
