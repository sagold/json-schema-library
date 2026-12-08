import { strict as assert } from "assert";
import { compileSchema } from "../../compileSchema";

// RFC 3339 appendix A: dur-week = 1*DIGIT "W" and cannot be combined with other units
describe("format duration - weeks cannot be combined with other units", () => {
    const node = compileSchema({ $schema: "draft-2019-09", format: "duration" });
    const valid = ["P1W", "P4W", "P1Y2M3DT4H5M6S", "P1D", "PT1H"];
    const invalid = ["P1W1D", "P1WT1H", "P1Y2W", "P1M2W", "P1D1W", "P"];

    valid.forEach((value) =>
        it(`accepts ${value}`, () => {
            assert.equal(node.validate(value).errors?.length ?? 0, 0);
        })
    );
    invalid.forEach((value) =>
        it(`rejects ${value}`, () => {
            assert.notEqual(node.validate(value).errors?.length ?? 0, 0);
        })
    );
});
