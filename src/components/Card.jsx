import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { motion } from "framer-motion";

function Card({ data, reference }) {
  return (
    <motion.div
      drag
      dragConstraints={reference}
      whileDrag={{ scale: 1.2 }}
      dragElastic={0.2}
      className="w-60 h-72 rounded-[50px] bg-zinc-900/90 text-white px-8 py-10 overflow-hidden relative"
    >
      <FaRegFileAlt />
      <p className="text-sm leading-none mt-5 font-semibold">
        {data?.desc}
      </p>
      <div className="footer absolute bottom-0 w-full left-0">
        <div className="flex items-center justify-between px-8 py-3 mb-5">
          <h5>{data?.filesize}</h5>
          <span className="flex items-center justify-between rounded-full bg-zinc-200 p-1">
            <LuDownload size="0.9em" color="#000" />
          </span>
        </div>
        <div className="tag w-full py-4 bg-green-600 flex items-center justify-center">
          <h3 className="text-sm font-semibold">Download now</h3>
        </div>
      </div>
    </motion.div>
  );
}

export default Card