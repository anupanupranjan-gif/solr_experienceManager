/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: CampaignsCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.CampaignsCtrl'));

    var CampaignsCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      CampaignsCtrl = $controller('CampaignsCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(CampaignsCtrl.awesomeThings.length).toBe(3);
    });
  });
});
