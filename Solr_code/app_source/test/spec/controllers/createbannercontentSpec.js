/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: CreateBannerContentCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.CreateBannerContentCtrl'));

    var CreateBannerContentCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      CreateBannerContentCtrl = $controller('CreateBannerContentCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(CreateBannerContentCtrl.awesomeThings.length).toBe(3);
    });
  });
});
