import { Router } from "express";
import { addAddressController, deleteAddressConroller, getAddressByUserIdController, getAllAddressesController, updateAddressController } from "../controllers/address.controller";

const router = Router();
router.post('/:user_id', addAddressController);
router.get('/:user_id', getAddressByUserIdController);
router.get('/', getAllAddressesController)
router.put('/:id',updateAddressController)
router.delete('/:id', deleteAddressConroller)
export default router;