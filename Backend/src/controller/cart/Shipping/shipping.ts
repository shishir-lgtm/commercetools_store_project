import type { Request, Response } from "express";
import { apiRoot } from "../../../client.js";

export async function getShippingMethods(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const cart = await apiRoot.carts().withId({ ID: req.params.id }).get().execute();
    const country = cart.body.shippingAddress?.country;
    if (!country) {
      res.status(400).json({ success: false, message: "Cart needs a shipping address with a country to find eligible shipping methods" });
      return;
    }
    const methods = await apiRoot.shippingMethods().get({
      queryArgs: { expand: ["zoneRates[*].zone"] },
    }).execute();
    const eligibleMethods = methods.body.results.filter((method) => {
      return method.active && method.zoneRates.some((zoneRate) =>
        zoneRate.zone.obj?.locations.some((location) => location.country === country) ?? false,
      );
    }).map((method) => ({
      id: method.id,
      key: method.key,
      name: method.name,
      localizedName: method.localizedName,
      zoneRates: method.zoneRates,
    }));
    res.status(200).json({ success: true, shippingMethods: eligibleMethods });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({ success: false, message: "Failed to fetch shipping methods", error: error.message, details: error.body });
  }
}

export async function setShippingMethod(req: Request<{ id: string }, unknown, { shippingMethodId?: string }>, res: Response): Promise<void> {
  try {
    const { shippingMethodId } = req.body;
    if (!shippingMethodId) { res.status(400).json({ success: false, message: "shippingMethodId is required" }); return; }
    const current = await apiRoot.carts().withId({ ID: req.params.id }).get().execute();
    const updated = await apiRoot.carts().withId({ ID: req.params.id }).post({ body: { version: current.body.version, actions: [{ action: "setShippingMethod", shippingMethod: { typeId: "shipping-method", id: shippingMethodId } }] } }).execute();
    res.status(200).json({ success: true, cart: updated.body });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({ success: false, message: "Failed to set shipping method", error: error.message, details: error.body });
  }
}

export async function removeShippingMethod(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const current = await apiRoot.carts().withId({ ID: req.params.id }).get().execute();
    const updated = await apiRoot.carts().withId({ ID: req.params.id }).post({ body: { version: current.body.version, actions: [{ action: "setShippingMethod", shippingMethod: undefined }] } }).execute();
    res.status(200).json({ success: true, cart: updated.body });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({ success: false, message: "Failed to remove shipping method", error: error.message, details: error.body });
  }
}
