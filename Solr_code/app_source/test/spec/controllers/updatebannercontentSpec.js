/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: UpdateBannerContentCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.UpdateBannerContentCtrl'));

    var UpdateBannerContentCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      UpdateBannerContentCtrl = $controller('UpdateBannerContentCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(UpdateBannerContentCtrl.awesomeThings.length).toBe(3);
    });
  });
});
