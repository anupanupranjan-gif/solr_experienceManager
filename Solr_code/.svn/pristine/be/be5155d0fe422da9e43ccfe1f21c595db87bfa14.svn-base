/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Controller: SearchTermsCtrl', function () {

    // load the controller's module
    beforeEach(module('c360App.controllers.SearchTermsCtrl'));

    var SearchTermsCtrl;
    var scope;

    // Initialize the controller and a mock scope
    beforeEach(inject(function ($controller, $rootScope) {
      scope = $rootScope.$new();
      SearchTermsCtrl = $controller('SearchTermsCtrl', {
        $scope: scope
        // place here mocked dependencies
      });
    }));

    it('should attach a list of awesomeThings to the scope', function () {
      expect(SearchTermsCtrl.awesomeThings.length).toBe(3);
    });
  });
});
