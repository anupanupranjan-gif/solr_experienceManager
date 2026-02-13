/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: BannerManagementCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.BannerManagementCtrl'));

    var BannerManagementCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      BannerManagementCtrl = $controller('BannerManagementCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(BannerManagementCtrl.awesomeThings.length).toBe(3);
    });
  });
});
