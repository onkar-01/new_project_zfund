import axios from "axios";
import React, { useEffect, useState } from "react";
import RepoCard from "./RepoCard";

const RepoList = ({ repos }: { repos:any }) => {
 

  return (
    <div className="flex flex-col space-y-2">
      {repos.map((item:any, _i:number) => {
        console.log(item);
        return <RepoCard item={item} key={_i} />;
      })}
    </div>
  );
};

export default RepoList;
