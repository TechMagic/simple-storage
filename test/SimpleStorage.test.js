const { expect } = require("chai");

describe("SimpleStorage", function () {
    it("Should set and get storedData", async function () {
        const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
        const simpleStorage = await SimpleStorage.deploy();
        await simpleStorage.waitForDeployment();

        await simpleStorage.set(45);
        expect(await simpleStorage.storedData()).to.equal(45);
    });
});

