/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: SessionHistoryCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.SessionHistoryCtrl'));

    var SessionHistoryCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      SessionHistoryCtrl = $controller('SessionHistoryCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(SessionHistoryCtrl.awesomeThings.length).toBe(3);
    });
  });
});
